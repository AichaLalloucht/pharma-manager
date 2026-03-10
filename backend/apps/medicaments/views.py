from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, extend_schema_view
from .models import Medicament
from .serializers import MedicamentSerializer

@extend_schema_view(
    list=extend_schema(summary="Liste des medicaments actifs", tags=["Medicaments"]),
    create=extend_schema(summary="Creer un medicament", tags=["Medicaments"]),
    retrieve=extend_schema(summary="Detail d'un medicament", tags=["Medicaments"]),
    update=extend_schema(summary="Modifier un medicament", tags=["Medicaments"]),
    partial_update=extend_schema(summary="Modification partielle", tags=["Medicaments"]),
    destroy=extend_schema(summary="Archiver un medicament", tags=["Medicaments"]),
)
class MedicamentViewSet(viewsets.ModelViewSet):
    serializer_class = MedicamentSerializer

    def get_queryset(self):
        queryset = Medicament.objects.filter(est_actif=True).select_related('categorie')
        search = self.request.query_params.get('search')
        categorie = self.request.query_params.get('categorie')
        if search:
            queryset = queryset.filter(nom__icontains=search)
        if categorie:
            queryset = queryset.filter(categorie_id=categorie)
        return queryset

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.est_actif = False
        instance.save()
        return Response(status=status.HTTP_204_NO_CONTENT)

    @extend_schema(summary="Medicaments en alerte de stock", tags=["Medicaments"])
    @action(detail=False, methods=['get'], url_path='alertes')
    def alertes(self, request):
        alertes = [m for m in self.get_queryset() if m.est_en_alerte]
        serializer = self.get_serializer(alertes, many=True)
        return Response(serializer.data)
