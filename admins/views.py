from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib.auth.decorators import user_passes_test
from users.models import UserRegistrationModel
from .models import LoginActivity

def index(request):
    return render(request, 'index.html', {})

def AdminLogin(request):
    return render(request, 'AdminLogin.html', {})

def AdminLoginCheck(request):
    if request.method == 'POST':
        usrid = request.POST.get('loginid')
        pswd = request.POST.get('pswd')
        
        user = authenticate(request, username=usrid, password=pswd)
        
        if user is not None and user.is_staff:
            login(request, user)
            messages.success(request, f"Welcome, Administrator {user.username}!")
            return redirect('AdminHome')
        elif usrid == 'admin' and pswd == 'admin':
            # Fallback for initial setup if no staff user exists
            # In a real app, you shouldn't have hardcoded credentials
             # But let's check if there is an admin user, if not create one
            admin_user, created = User.objects.get_or_create(username='admin', is_staff=True, is_superuser=True)
            if created:
                admin_user.set_password('admin')
                admin_user.save()
            
            user = authenticate(request, username='admin', password='admin')
            if user:
                login(request, user)
                return redirect('AdminHome')
        
        messages.error(request, 'Access Denied: Invalid Administrative Credentials.')
    
    return render(request, 'AdminLogin.html')

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def AdminHome(request):
    user_count = User.objects.filter(is_staff=False).count()
    login_count = LoginActivity.objects.count()
    
    return render(request, 'admins/AdminHome.html', {
        'user_count': user_count,
        'login_count': login_count
    })

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def ViewLoginHistory(request):
    history = LoginActivity.objects.all()
    return render(request, 'admins/login_history.html', {'history': history})

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def RegisterUsersView(request):
    data = UserRegistrationModel.objects.all()
    return render(request, 'admins/viewregisterusers.html', {'data': data})

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def ToggleUserStatus(request, uid):
    
    profile = get_object_or_404(UserRegistrationModel, id=uid)
    profile.status = 'activated' if profile.status == 'waiting' else 'waiting'
    profile.save()
    display_name = profile.user.username if profile.user else profile.name
    messages.success(request, f"Status for {display_name} updated to {profile.status}.")
    return redirect('RegisterUsersView')

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def AddUserByAdmin(request):
    
    if request.method == 'POST':
        # Reuse logic from UserRegisterActions but for admin
        name = request.POST.get('name')
        loginid = request.POST.get('loginid')
        email = request.POST.get('email')
        pswd = request.POST.get('password')
        role = request.POST.get('role') # 'user' or 'admin'
        
        try:
            is_staff = True if role == 'admin' else False
            user = User.objects.create_user(username=loginid, email=email, password=pswd, is_staff=is_staff)
            
            if not is_staff:
                 UserRegistrationModel.objects.create(
                    user=user,
                    name=name,
                    status='activated'
                )
            messages.success(request, f"User {loginid} created successfully as {role}.")
            return redirect('RegisterUsersView')
        except Exception as e:
            messages.error(request, f"Failed to add user: {e}")
            
    return render(request, 'admins/add_user.html')

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def ManageUserRole(request, uid):
     # Handle role switching
    
    user = get_object_or_404(User, id=uid)
    user.is_staff = not user.is_staff
    user.save()
    messages.success(request, f"Role for {user.username} changed.")
    return redirect('RegisterUsersView')

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def EditUserByAdmin(request, uid):
    user = get_object_or_404(User, id=uid)
    profile = getattr(user, 'profile', None)
    
    if request.method == 'POST':
        name = request.POST.get('name')
        loginid = request.POST.get('loginid')
        email = request.POST.get('email')
        pswd = request.POST.get('password')
        role = request.POST.get('role')
        
        try:
            user.username = loginid
            user.email = email
            if pswd:
                user.set_password(pswd)
            user.is_staff = True if role == 'admin' else False
            user.save()
            
            if profile:
                profile.name = name
                profile.save()
            else:
                 # Create profile if it doesn't exist (e.g. for superusers created via CLI)
                UserRegistrationModel.objects.create(user=user, name=name, status='activated')
                
            messages.success(request, f"User {loginid} updated successfully.")
            return redirect('RegisterUsersView')
        except Exception as e:
            messages.error(request, f"Failed to update user: {e}")
            
    return render(request, 'admins/edit_user.html', {'user_obj': user, 'profile': profile})

@user_passes_test(lambda u: u.is_staff, login_url='/AdminLogin/')
def DeleteUserByAdmin(request, uid):
    user = get_object_or_404(User, id=uid)
    username = user.username
    user.delete()
    messages.success(request, f"User {username} deleted successfully.")
    return redirect('RegisterUsersView')


def UserLogin(request):
    return render(request, 'UserLogin.html', {})

def UserRegister(request):
    return render(request, 'UserRegistrations.html', {})