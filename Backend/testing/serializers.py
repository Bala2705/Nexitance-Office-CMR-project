from rest_framework import serializers
from .models import Task, Testing, Notification

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model=Task
        fields="__all__"

class SubmitTestingSerializer(serializers.ModelSerializer):
    class Meta:
        model=Testing
        fields=["task","tested_by","test_status","remarks","bug_report","snapshot"]

class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model=Notification
        fields="__all__"
