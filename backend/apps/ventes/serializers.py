from rest_framework import serializers
from django.db import transaction
from .models import Vente, LigneVente
from apps.medicaments.models import Medicament

class LigneVenteSerializer(serializers.ModelSerializer):
    medicament_nom = serializers.CharField(source='medicament.nom', read_only=True)

    class Meta:
        model = LigneVente
        fields = ['id', 'medicament', 'medicament_nom', 'quantite', 'prix_unitaire', 'sous_total']
        read_only_fields = ['sous_total', 'prix_unitaire']

class LigneVenteCreateSerializer(serializers.Serializer):
    medicament = serializers.PrimaryKeyRelatedField(
        queryset=Medicament.objects.filter(est_actif=True)
    )
    quantite = serializers.IntegerField(min_value=1)

class VenteSerializer(serializers.ModelSerializer):
    lignes = LigneVenteSerializer(many=True, read_only=True)

    class Meta:
        model = Vente
        fields = ['id', 'reference', 'date_vente', 'total_ttc', 'statut', 'notes', 'lignes']
        read_only_fields = ['reference', 'date_vente', 'total_ttc']

class VenteCreateSerializer(serializers.Serializer):
    lignes = LigneVenteCreateSerializer(many=True)
    notes = serializers.CharField(required=False, allow_blank=True, default='')

    def validate_lignes(self, lignes):
        if not lignes:
            raise serializers.ValidationError("La vente doit contenir au moins un article.")
        for ligne in lignes:
            med = ligne['medicament']
            if med.stock_actuel < ligne['quantite']:
                raise serializers.ValidationError(
                    f"Stock insuffisant pour {med.nom}: disponible {med.stock_actuel}, demande {ligne['quantite']}."
                )
        return lignes

    @transaction.atomic
    def create(self, validated_data):
        lignes_data = validated_data.pop('lignes')
        vente = Vente.objects.create(**validated_data)
        for ligne in lignes_data:
            med = ligne['medicament']
            LigneVente.objects.create(
                vente=vente,
                medicament=med,
                quantite=ligne['quantite'],
                prix_unitaire=med.prix_vente,
            )
            med.stock_actuel -= ligne['quantite']
            med.save()
        vente.calculer_total()
        return vente
