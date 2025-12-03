from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Testing, Notification

@receiver(post_save, sender=Testing)
def notif(sender, instance, created, **kwargs):
    task=instance.task
    tester=instance.tested_by
    if instance.test_status=="Passed":
        Notification.objects.create(sender=tester, receiver=None, message=f"Task {task.task_id} passed testing.", type="Deployment")
    else:
        Notification.objects.create(sender=tester, receiver=task.assigned_to, message=f"Task {task.task_id} failed testing.", type="TestingFailed")
