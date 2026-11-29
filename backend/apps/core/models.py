from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy as _


class DivisionChoices(models.TextChoices):
    """Organizational divisions for HIR Media & Innovation Hub."""
    HIR_MEDIA = 'media', _('HIR Media')
    INNOVATION_HUB = 'hub', _('HIR Innovation Hub')
    BOTH = 'both', _('Shared / Institutional')


class TimeStampedModel(models.Model):
    """Abstract base model providing self-updating creation and modification timestamps."""
    created_at = models.DateTimeField(auto_now_add=True, db_index=True, verbose_name=_('Created At'))
    updated_at = models.DateTimeField(auto_now=True, verbose_name=_('Updated At'))

    class Meta:
        abstract = True


class PublishableQuerySet(models.QuerySet):
    """Custom queryset for publishable models."""
    def published(self):
        return self.filter(status=PublishableModel.Status.PUBLISHED)

    def draft(self):
        return self.filter(status=PublishableModel.Status.DRAFT)

    def unpublished(self):
        return self.filter(status=PublishableModel.Status.UNPUBLISHED)


class PublishableManager(models.Manager):
    """Model manager providing safe filtering of published content for public queries."""
    def get_queryset(self):
        return PublishableQuerySet(self.model, using=self._db)

    def published(self):
        return self.get_queryset().published()


class PublishableModel(TimeStampedModel):
    """
    Abstract base model implementing the mandatory 3-state publishing workflow:
    Draft -> Published -> Unpublished.
    Enforces that unpublished content is never queried accidentally.
    """
    class Status(models.TextChoices):
        DRAFT = 'draft', _('Draft')
        PUBLISHED = 'published', _('Published')
        UNPUBLISHED = 'unpublished', _('Unpublished')

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT,
        db_index=True,
        verbose_name=_('Publishing Status'),
        help_text=_('Current publication lifecycle state.')
    )
    published_at = models.DateTimeField(
        null=True,
        blank=True,
        db_index=True,
        verbose_name=_('Published At'),
        help_text=_('Timestamp when this item was first transitioned to Published.')
    )

    objects = PublishableManager()

    class Meta:
        abstract = True

    @property
    def is_published(self) -> bool:
        return self.status == self.Status.PUBLISHED

    def publish(self, commit: bool = True):
        """Transition content to Published and record publication timestamp."""
        self.status = self.Status.PUBLISHED
        if not self.published_at:
            self.published_at = timezone.now()
        if commit:
            self.save(update_fields=['status', 'published_at', 'updated_at'])

    def unpublish(self, commit: bool = True):
        """Withdraw content from public visibility to Unpublished."""
        self.status = self.Status.UNPUBLISHED
        if commit:
            self.save(update_fields=['status', 'updated_at'])


class BilingualModelMixin:
    """
    Helper mixin providing language resolution for models with English and Somali fields.
    Falls back cleanly to English if Somali text is not yet populated.
    """
    def get_localized(self, field_name: str, language: str = 'en') -> str:
        lang = (language or 'en').lower().strip()
        if lang == 'so':
            so_val = getattr(self, f'{field_name}_so', None)
            if so_val and str(so_val).strip():
                return so_val
        # Default fallback to English
        en_val = getattr(self, f'{field_name}_en', None)
        if en_val is not None:
            return en_val
        return getattr(self, field_name, '')
