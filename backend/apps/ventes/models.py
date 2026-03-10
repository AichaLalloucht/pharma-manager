from django.db import models
from django.utils import timezone

class Vente(models.Model):
    STATUT_CHOICES = [
        ('en_cours', 'En cours'),
        ('completee', 'Completee'),
        ('annulee', 'Annulee'),
    ]

    reference = models.CharField(max_length=20, unique=True, blank=True)
    date_vente = models.DateTimeField(auto_now_add=True)
    total_ttc = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    statut = models.CharField(max_length=20, choices=STATUT_CHOICES, default='completee')
    notes = models.TextField(blank=True, default='')

    class Meta:
        verbose_name = 'Vente'
        verbose_name_plural = 'Ventes'
        ordering = ['-date_vente']

    def __str__(self):
        return self.reference

    def save(self, *args, **kwargs):
        if not self.reference:
            annee = timezone.now().year
            count = Vente.objects.filter(date_vente__year=annee).count() + 1
            self.reference = f'VNT-{annee}-{str(count).zfill(4)}'
        super().save(*args, **kwargs)

    def calculer_total(self):
        self.total_ttc = sum(ligne.sous_total for ligne in self.lignes.all())
        self.save()


class LigneVente(models.Model):
    vente = models.ForeignKey(Vente, on_delete=models.CASCADE, related_name='lignes')
    medicament = models.ForeignKey('medicaments.Medicament', on_delete=models.PROTECT)
    quantite = models.PositiveIntegerField()
    prix_unitaire = models.DecimalField(max_digits=10, decimal_places=2)
    sous_total = models.DecimalField(max_digits=12, decimal_places=2, editable=False)

    class Meta:
        verbose_name = 'Ligne de vente'
        verbose_name_plural = 'Lignes de vente'

    def save(self, *args, **kwargs):
        self.sous_total = self.quantite * self.prix_unitaire
        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.medicament.nom} x{self.quantite}'
