from django.urls import path
from . import views

urlpatterns=[
 path("pending/", views.PendingTestsView.as_view()),
 path("task/<int:task_id>/", views.TaskDetailView.as_view()),
 path("submit/", views.SubmitTestView.as_view()),
 path("notifications/", views.NotificationListView.as_view()),
]
