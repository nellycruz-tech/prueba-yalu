# backend/trabajos/serializers.py
from rest_framework import serializers
from .models import TrabajoManual, TrabajoManualFoto


class TrabajoFotoSerializer(serializers.ModelSerializer):
    imagen = serializers.SerializerMethodField()

    class Meta:
        model = TrabajoManualFoto
        fields = ['id', 'imagen', 'orden']

    def get_imagen(self, obj):
        request = self.context.get('request')
        if obj.imagen and request:
            return request.build_absolute_uri(obj.imagen.url)
        return None


class TrabajoManualSerializer(serializers.ModelSerializer):
    fotos = TrabajoFotoSerializer(many=True, read_only=True)
    categoria_display = serializers.CharField(source='get_categoria_display', read_only=True)

    class Meta:
        model = TrabajoManual
        fields = [
            'id', 
            'titulo', 
            'descripcion',
            'categoria',           
            'categoria_display',   
            'precio_estimado', 
            'precio_final',        
            'estado',
            'whatsapp_link',       
            'fotos', 
            'created_at'
        ]