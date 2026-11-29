import re
from rest_framework import serializers
from apps.interactions.models import ContactMessage, NewsletterSubscriber


class ContactMessageSerializer(serializers.ModelSerializer):
    """Serializer for staff management of contact form submissions."""
    class Meta:
        model = ContactMessage
        fields = [
            'id',
            'name',
            'email',
            'phone',
            'subject',
            'message',
            'status',
            'is_notification_sent',
            'ip_address',
            'created_at',
            'updated_at',
        ]


class ContactMessageCreateSerializer(serializers.ModelSerializer):
    """Serializer for incoming public contact form submissions."""
    # Honeypot field for bot mitigation (must remain empty)
    honeypot = serializers.CharField(required=False, write_only=True, allow_blank=True)

    class Meta:
        model = ContactMessage
        fields = [
            'name',
            'email',
            'phone',
            'subject',
            'message',
            'honeypot',
        ]

    def validate_name(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError("Name must be at least 2 characters long.")
        return cleaned

    def validate_message(self, value):
        cleaned = value.strip()
        if len(cleaned) < 10:
            raise serializers.ValidationError("Message must be at least 10 characters long.")
        return cleaned

    def validate(self, attrs):
        honeypot = attrs.pop('honeypot', '')
        if honeypot:
            # Silently discard or flag bot submissions
            raise serializers.ValidationError({"honeypot": "Spam detected."})
        return attrs


class NewsletterSubscriberCreateSerializer(serializers.ModelSerializer):
    """Serializer for newsletter subscriptions with idempotent deduplication."""
    class Meta:
        model = NewsletterSubscriber
        fields = [
            'email',
            'preferred_language',
            'source_page',
        ]

    def validate_email(self, value):
        return value.lower().strip()

    def create(self, validated_data):
        email = validated_data['email']
        subscriber, created = NewsletterSubscriber.objects.get_or_create(
            email=email,
            defaults=validated_data,
        )
        if not created:
            # Re-activate subscriber if previously unsubscribed and update preferences
            if subscriber.status == NewsletterSubscriber.SubscriberStatus.UNSUBSCRIBED:
                subscriber.status = NewsletterSubscriber.SubscriberStatus.ACTIVE
            subscriber.preferred_language = validated_data.get('preferred_language', subscriber.preferred_language)
            subscriber.source_page = validated_data.get('source_page', subscriber.source_page)
            subscriber.save()
        return subscriber
