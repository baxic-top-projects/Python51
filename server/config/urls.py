from django.http import HttpResponse
from django.urls import path
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularRedocView,
    SpectacularSwaggerView,
)

from apps.core.controllers.ping_api import PingApiView
from apps.core.controllers.auth_api import login, register, logout


def home(request):
    return HttpResponse(
        'Python51 API. Документация: <a href="/swagger/">Swagger UI</a>, '
        '<a href="/redoc/">ReDoc</a>.',
        content_type='text/html; charset=utf-8',
    )


urlpatterns = [
    path('', home, name='home'),
    path('api/ping/', PingApiView.as_view(), name='api_ping'),
    path('api/login/', login, name='api_login'),
    path('api/register/', register, name='api_register'),
    path('api/logout/', logout, name='api_logout'),
    path('schema/', SpectacularAPIView.as_view(), name='schema'),
    path('swagger/', SpectacularSwaggerView.as_view(url_name='schema'), name='schema-swagger-ui'),
    path('swagger-ui/', SpectacularSwaggerView.as_view(url_name='schema'), name='schema-swagger-ui-alt'),
    path('swagger-ui/index.html', SpectacularSwaggerView.as_view(url_name='schema'), name='schema-swagger-ui-html'),
    path('redoc/', SpectacularRedocView.as_view(url_name='schema'), name='schema-redoc'),
    path('swagger.json', SpectacularAPIView.as_view(), name='schema-json'),
]
