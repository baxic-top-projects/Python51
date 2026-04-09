from django.contrib.auth import authenticate
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.status import HTTP_400_BAD_REQUEST, HTTP_401_UNAUTHORIZED, HTTP_200_OK
from rest_framework_simplejwt.tokens import RefreshToken

from apps.core.models import User


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)

    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


@csrf_exempt
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    email = request.data.get('email')
    password = request.data.get('password')
    if not email or not password:
        return Response({'error': 'Email и пароль обязательны.'}, status=HTTP_400_BAD_REQUEST)


    # Попытка найти пользователя по email
    try:
        user = User.objects.get(email=email)
        # Проверка пароля вручную
        if user.check_password(password):
            tokens = get_tokens_for_user(user)
            return Response({'success': True, 'tokens': tokens, 'user': {'id': user.id, 'email': user.email}})
        else:
            return Response({'error': 'Неверные учетные данные.'}, status=HTTP_401_UNAUTHORIZED)
    except User.DoesNotExist:
        return Response({'error': 'Неверные учетные данные.'}, status=HTTP_401_UNAUTHORIZED)



@csrf_exempt
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    email = request.data.get('email')
    password = request.data.get('password')
    password_confirm = request.data.get('password_confirm')

    if not email or not password or not password_confirm:
        return Response({'error': 'Все поля обязательны.'}, status=HTTP_400_BAD_REQUEST)

    if password != password_confirm:
        return Response({'error': 'Пароли не совпадают.'}, status=HTTP_400_BAD_REQUEST)

    if User.objects.filter(email=email).exists():
        return Response({'error': 'Пользователь с таким email уже существует.'}, status=HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(email=email, password=password)
    user.save()
    tokens = get_tokens_for_user(user)
    return Response({'success': True, 'tokens': tokens, 'user': {'id': user.id, 'email': user.email}})