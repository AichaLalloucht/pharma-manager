from rest_framework import serializers
from .models import Medicament
from apps.categories.serializers import CategorieSerializer

class MedicamentSerializer(serializers.ModelSerializer):
    categorie_detail = CategorieSerializer(source='categorie', read_only=True)
    est_en_alerte = serializers.BooleanField(read_only=True)

    class Meta:
        model = Medicament
        fields = [
            'id', 'nom', 'dci', 'categorie', 'categorie_detail', 'forme',
            'dosage', 'prix_achat', 'prix_vente', 'stock_actuel', 'stock_minimum',
            'date_expiration', 'ordonnance_requise', 'date_creation', 'est_actif', 'est_en_alerte'
        ]
        read_only_fields = ['date_creation', 'est_actif']

    def validate_prix_vente(self, value):
        if value <= 0:
            raise serializers.ValidationError("Le prix de vente doit etre superieur a 0.")
        return value

    def validate_prix_achat(self, value):
        if value <= 0:
            raise serializers.ValidationError("Le prix d'achat doit etre superieur a 0.")
        return value

    def validate(self, data):
        prix_achat = data.get('prix_achat', getattr(self.instance, 'prix_achat', None))
        prix_vente = data.get('prix_vente', getattr(self.instance, 'prix_vente', None))
        if prix_achat and prix_vente and prix_vente < prix_achat:
            raise serializers.ValidationError(
                {"prix_vente": "Le prix de vente ne peut pas etre inferieur au prix d'achat."}
            )
        return data
