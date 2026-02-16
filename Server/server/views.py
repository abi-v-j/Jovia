# server/views.py  (drop-in replacement)
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from server.models import *
import json



# ---------- DISTRICT ----------
@csrf_exempt
def District(request):
    data = list(tbl_district.objects.values())
    if request.method == 'POST':
        tbl_district.objects.create(district_name=request.POST['district_name'])
        return JsonResponse({'msg': "Inserted successfully"})
    return JsonResponse({'data': data})



@csrf_exempt
def DeleteDistrict(request, did):
    tbl_district.objects.get(id=did).delete()
    return JsonResponse({'data': list(tbl_district.objects.values())})



@csrf_exempt
def EditDistrict(request, did):
    if request.method == 'PUT':
        
        tbl_district.objects.filter(id=did).update(district_name=json.loads(request.body)['district_name'])
    return JsonResponse({'data': list(tbl_district.objects.values())})



@csrf_exempt
def Category(request):
    if request.method == 'POST':
        tbl_category.objects.create(category_name=request.POST['category_name'])
        return JsonResponse({'msg': "Inserted successfully"})

    data = list(tbl_category.objects.values())
    return JsonResponse({'data': data})


@csrf_exempt
def DeleteCategory(request, did):
    tbl_category.objects.get(id=did).delete()
    return JsonResponse({'data': list(tbl_category.objects.values())})

@csrf_exempt
def EditCategory(request, did):
    if request.method == 'PUT':
        
        tbl_category.objects.filter(id=did).update(category_name=json.loads(request.body)['category_name'])
    return JsonResponse({'data': list(tbl_category.objects.values())})



@csrf_exempt
def Admin(request):
    if request.method == 'POST':
        tbl_admin.objects.create(admin_name=request.POST['admin_name'],admin_email=request.POST['admin_email'],admin_password=request.POST['admin_password'])
        return JsonResponse({'msg': "Inserted successfully"})

    data=list(tbl_admin.objects.values())
    return JsonResponse({'data': data})