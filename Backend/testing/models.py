from django.db import models
from django.contrib.auth import get_user_model
User=get_user_model()

class Task(models.Model):
    task_id=models.AutoField(primary_key=True)
    title=models.CharField(max_length=255)
    description=models.TextField(blank=True)
    assigned_to=models.ForeignKey(User,null=True,blank=True,on_delete=models.SET_NULL)
    review_status=models.CharField(max_length=30,default="Pending")
    employee_snapshot=models.FileField(upload_to="employee_snapshots/",null=True,blank=True)

class Testing(models.Model):
    test_id=models.AutoField(primary_key=True)
    task=models.ForeignKey(Task,on_delete=models.CASCADE,related_name="tests")
    tested_by=models.ForeignKey(User,null=True,blank=True,on_delete=models.SET_NULL)
    test_date=models.DateTimeField(auto_now_add=True)
    test_status=models.CharField(max_length=20,default="Pending")
    bug_report=models.TextField(blank=True)
    remarks=models.TextField(blank=True)
    snapshot=models.FileField(upload_to="testing_snapshots/",null=True,blank=True)

class Notification(models.Model):
    notification_id=models.AutoField(primary_key=True)
    sender=models.ForeignKey(User,null=True,blank=True,on_delete=models.SET_NULL,related_name="sent_notifications")
    receiver=models.ForeignKey(User,null=True,blank=True,on_delete=models.SET_NULL,related_name="received_notifications")
    message=models.TextField()
    type=models.CharField(max_length=50,blank=True)
    status=models.CharField(max_length=15,default="Unread")
    timestamp=models.DateTimeField(auto_now_add=True)
