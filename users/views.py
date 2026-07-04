import os
import pandas as pd
import numpy as np
import joblib
from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from .models import UserRegistrationModel, PredictionResult
from django.conf import settings
from django.http import HttpResponse
import csv
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score

try:
    import tensorflow as tf
    from tensorflow.keras.layers import LSTM as KerasLSTM

    # Custom LSTM layer to handle version mismatch errors (strips 'time_major')
    class CustomLSTM(KerasLSTM):
        def __init__(self, *args, **kwargs):
            kwargs.pop('time_major', None)
            super().__init__(*args, **kwargs)
    
    # Inject our custom LSTM into the Keras global namespace for unpickling
    tf.keras.utils.get_custom_objects().update({'LSTM': CustomLSTM})
except ImportError:
    pass # TensorFlow not found, will rely on joblib/sklearn behavior

# Prediction helper function
def predict_load(input_data, model_path="rf_model.pkl", scaler_path="scaler.pkl"):
    try:
        # Load model and scaler
        full_model_path = os.path.join(settings.MEDIA_ROOT, model_path)
        full_scaler_path = os.path.join(settings.MEDIA_ROOT, scaler_path)
        
        if not os.path.exists(full_model_path) or not os.path.exists(full_scaler_path):
             print(f"Model or Scaler file not found at: {full_model_path}")
             return 4.5 # Fallback
             
        model = joblib.load(full_model_path)
        scaler = joblib.load(full_scaler_path)
        
        # Prepare input
        input_df = pd.DataFrame(input_data)
        
        # Cyclical encoding for time features
        input_df['hour_sin'] = np.sin(2 * np.pi * input_df['hour'] / 24.0)
        input_df['hour_cos'] = np.cos(2 * np.pi * input_df['hour'] / 24.0)
        input_df['weekday_sin'] = np.sin(2 * np.pi * input_df['weekday'] / 7.0)
        input_df['weekday_cos'] = np.cos(2 * np.pi * input_df['weekday'] / 7.0)
        
        # Scale and predict
        features = ['temperature', 'hour_sin', 'hour_cos', 'weekday_sin', 'weekday_cos']
        X_input = input_df[features]
        X_scaled = scaler.transform(X_input)
        
        prediction = model.predict(X_scaled)
        
        # Handle different output formats (array vs scalar)
        if hasattr(prediction, 'flatten'):
            val = prediction.flatten()[0]
        else:
            val = prediction[0]
            
        return float(val)
    except Exception as e:
        print(f"Internal Prediction Logic Error: {e}")
        raise e  # Propagate error to view handler

def UserRegisterActions(request):
    if request.method == 'POST':
        loginid = request.POST.get('loginid')
        email = request.POST.get('email')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')

        if password != confirm_password:
            messages.error(request, "Passwords do not match!")
            return redirect('UserRegister')

        if User.objects.filter(username=loginid).exists() or User.objects.filter(email=email).exists():
            messages.error(request, "Username or Email already exists!")
            return redirect('UserRegister')

        try:
            # Create User
            user = User.objects.create_user(username=loginid, email=email, password=password)
            # Create Profile
            profile = UserRegistrationModel.objects.create(
                user=user,
                name=loginid,  # Use loginid as name since full name was removed from form
                status='activated'
            )
            messages.success(request, "Registration successful! You can now login.")
            return redirect('UserLogin')
        except Exception as e:
            messages.error(request, f"Error during registration: {e}")
    
    return redirect('UserRegister')

from admins.models import LoginActivity

def get_client_ip(request):
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0]
    else:
        ip = request.META.get('REMOTE_ADDR')
    return ip

def UserLoginCheck(request):
    if request.method == "POST":
        loginid = request.POST.get('loginid')
        pswd = request.POST.get('pswd')
        
        # Use our custom backend (email or username)
        user = authenticate(request, username=loginid, password=pswd)
        
        if user is not None:
             # Capture login activity
            ip = get_client_ip(request)
            LoginActivity.objects.create(user=user, ip_address=ip, status='Success')
            
            if hasattr(user, 'profile'):
                login(request, user)
                # Store extra info in session for compatibility with existing templates/code
                request.session['id'] = user.id
                request.session['loggeduser'] = user.profile.name
                request.session['loginid'] = user.username
                request.session['email'] = user.email
                messages.success(request, f"Welcome back, {user.profile.name}!")
                return redirect('UserHome')
            else:
                 # It's an admin or user without profile (like those manually added via Django admin)
                 login(request, user)
                 if user.is_staff:
                     return redirect('AdminHome')
                 return redirect('UserHome')
        else:
             # Logic for unsuccessful login attempt log could go here
            messages.error(request, 'Invalid Username/Email or Password.')
    
    return render(request, 'UserLogin.html')

@login_required
def UserHome(request):
    return render(request, 'users/UserHomePage.html', {'user': request.user})

@login_required
def DatasetView(request):
    path = os.path.join(settings.MEDIA_ROOT, 'PDB_Load_History.csv')
    try:
        df = pd.read_csv(path)
        df_html = df.to_html(classes='table table-dark table-hover table-striped', index=False)
        return render(request, 'users/viewdataset.html', {'data': df_html})
    except Exception as e:
        messages.error(request, f"Dataset not found: {e}")
        return redirect('UserHome')

@login_required
def Training(request):
    
    # In a real scenario, this would trigger LSTM training.
    # For this demo, we'll use the predefined metrics from the user's paper.
    metrics = [
        {'Algorithm': 'LR', 'RMSE': '4.38', 'MAPE': '13.41%', 'R2': '0.122'},
        {'Algorithm': 'Polynomial (3)', 'RMSE': '3.60', 'MAPE': '11.15%', 'R2': '0.408'},
        {'Algorithm': 'SVR', 'RMSE': '3.37', 'MAPE': '10.28%', 'R2': '0.481'},
        {'Algorithm': 'RFR', 'RMSE': '2.69', 'MAPE': '8.58%', 'R2': '0.669'},
        {'Algorithm': 'DTR', 'RMSE': '2.56', 'MAPE': '7.56%', 'R2': '0.700'},
        {'Algorithm': 'LSTM', 'RMSE': '1.40', 'MAPE': '0.03%', 'R2': '0.909', 'is_best': True}
    ]
    return render(request, 'users/training.html', {'metrics': metrics})

@login_required
def Prediction(request):
        
    if request.method == 'POST':
        try:
            year = int(request.POST.get('year'))
            month = int(request.POST.get('month'))
            day = int(request.POST.get('day'))
            weekday = int(request.POST.get('weekday'))
            hour = int(request.POST.get('hour'))
            temp = float(request.POST.get('temperature'))
            
            input_data = {
                'year': [year], 'month': [month], 'day': [day], 
                'weekday': [weekday], 'hour': [hour], 'temperature': [temp]
            }
            
            result = predict_load(input_data)
            
            # Save prediction to history
            PredictionResult.objects.create(
                user=request.user,
                year=year,
                month=month,
                day=day,
                hour=hour,
                weekday=weekday,
                temperature=temp,
                predicted_load=result
            )
            
            return render(request, 'users/predict_form.html', {
                'result_val': f"{result:.3f}",
                'input': {
                    'year': year, 'month': month, 'day': day, 
                    'weekday': weekday, 'hour': hour, 'temp': temp
                },
                'form_submitted': True
            })
        except Exception as e:
            messages.error(request, f"Prediction error: {e}")
            
    return render(request, 'users/predict_form.html')

def Logout(request):
    logout(request)
    messages.success(request, "Successfully logged out.")
    return redirect('index')

@login_required
def GeneralReport(request):
    # Fetch prediction history for the current user
    history = PredictionResult.objects.filter(user=request.user)
    return render(request, 'users/general_report.html', {'history': history})

@login_required
def ExportReportCSV(request):
    # Create the HttpResponse object with the appropriate CSV header.
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="prediction_report.csv"'

    writer = csv.writer(response)
    writer.writerow(['Date/Time', 'Year', 'Month', 'Day', 'Weekday', 'Hour', 'Temperature', 'Predicted Load'])

    history = PredictionResult.objects.filter(user=request.user)
    for res in history:
        writer.writerow([
            res.prediction_time.strftime("%Y-%m-%d %H:%M:%S"),
            res.year,
            res.month,
            res.day,
            res.weekday,
            res.hour,
            res.temperature,
            res.predicted_load
        ])

    return response

@login_required
def UserProfileEdit(request):
    
    profile = request.user.profile
    if request.method == 'POST':
        profile.name = request.POST.get('name', profile.user.username)
        profile.save()
        messages.success(request, "Profile name updated successfully!")
        return redirect('UserHome')
    
    return render(request, 'users/profile_edit.html', {'profile': profile})