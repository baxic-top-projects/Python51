from drf_spectacular.utils import extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView


class PingApiView(APIView):
    """Минимальный endpoint для проверки API и схемы Swagger."""

    @extend_schema(
        summary='Ping',
        description='Проверка доступности API.',
        responses={200: {'type': 'object', 'properties': {'status': {'type': 'string'}}}},
    )
    def get(self, request):
        return Response({'status': 'ok'})
