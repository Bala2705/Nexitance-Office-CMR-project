from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Task, Testing, Notification
from .serializers import TaskSerializer, SubmitTestingSerializer, NotificationSerializer

class PendingTestsView(generics.ListAPIView):
    serializer_class=TaskSerializer
    def get_queryset(self):
        return Task.objects.filter(review_status="Approved")

class TaskDetailView(generics.RetrieveAPIView):
    serializer_class=TaskSerializer
    lookup_field="task_id"
    def get_queryset(self):
        return Task.objects.all()

class SubmitTestView(APIView):
    def post(self, request):
        serializer=SubmitTestingSerializer(data=request.data)
        if serializer.is_valid():
            obj=serializer.save()
            return Response({"message":"Test submitted","test_id":obj.test_id}, status=201)
        return Response(serializer.errors, status=400)

class NotificationListView(generics.ListAPIView):
    serializer_class=NotificationSerializer
    def get_queryset(self):
        user=self.request.query_params.get("user")
        return Notification.objects.filter(receiver_id=user)
