from rest_framework import viewsets, status
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, extend_schema_view
from .models import Categorie
from .serializers import CategorieSerializer

@extend_schema_view(
    list=extend_schema(summary="Liste des categories", tags=["Categories"]),
    create=extend_schema(summary="Creer une categorie", tags=["Categories"]),
    retrieve=extend_schema(summary="Detail d'une categorie", tags=["Categories"]),
    update=extend_schema(summary="Modifier une categorie", tags=["Categories"]),
    partial_update=extend_schema(summary="Modifier partiellement", tags=["Categories"]),
    destroy=extend_schema(summary="Supprimer une categorie", tags=["Categories"]),
)
class CategorieViewSet(viewsets.ModelViewSet):
    queryset = Categorie.objects.all()
    serializer_class = CategorieSerializer

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        if instance.medicaments.filter(est_actif=True).exists():
            return Response(
                {"detail": "Impossible de supprimer une categorie contenant des medicaments actifs."},
                status=status.HTTP_400_BAD_REQUEST
            )
        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)
