from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, extend_schema_view
from django.db import transaction
from .models import Vente
from .serializers import VenteSerializer, VenteCreateSerializer

@extend_schema_view(
    list=extend_schema(summary="Historique des ventes", tags=["Ventes"]),
    retrieve=extend_schema(summary="Detail d'une vente", tags=["Ventes"]),
)
class VenteViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Vente.objects.prefetch_related('lignes__medicament').all()
    serializer_class = VenteSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        date = self.request.query_params.get('date')
        statut = self.request.query_params.get('statut')
        if date:
            queryset = queryset.filter(date_vente__date=date)
        if statut:
            queryset = queryset.filter(statut=statut)
        return queryset

    @extend_schema(summary="Enregistrer une vente", tags=["Ventes"], request=VenteCreateSerializer)
    def create(self, request):
        serializer = VenteCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        vente = serializer.save()
        return Response(VenteSerializer(vente).data, status=status.HTTP_201_CREATED)

    @extend_schema(summary="Annuler une vente", tags=["Ventes"])
    @action(detail=True, methods=['post'], url_path='annuler')
    @transaction.atomic
    def annuler(self, request, pk=None):
        vente = self.get_object()
        if vente.statut == 'annulee':
            return Response({"detail": "Cette vente est deja annulee."}, status=status.HTTP_400_BAD_REQUEST)
        for ligne in vente.lignes.all():
            ligne.medicament.stock_actuel += ligne.quantite
            ligne.medicament.save()
        vente.statut = 'annulee'
        vente.save()
        return Response(VenteSerializer(vente).data)
