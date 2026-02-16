
from django.urls import path
from server import views  # import from project folder

urlpatterns = [
    path('District/', views.District),
    path('DeleteDistrict/<int:did>/', views.DeleteDistrict),  
    path('EditDistrict/<int:did>/', views.EditDistrict),  

    path('Category/', views.Category),
    path('Admin/', views.Admin),

]
