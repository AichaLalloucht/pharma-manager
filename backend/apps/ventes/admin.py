from django.contrib import admin
from .models import Vente, LigneVente

class LigneVenteInline(admin.TabularInline):
    model = LigneVente
    extra = 0
    readonly_fields = ['sous_total']

@admin.register(Vente)
class VenteAdmin(admin.ModelAdmin):
    list_display = ['reference', 'date_vente', 'total_ttc', 'statut']
    list_filter = ['statut']
    inlines = [LigneVenteInline]
    readonly_fields = ['reference', 'total_ttc']
