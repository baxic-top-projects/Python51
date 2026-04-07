from django.db import models

from apps.core.models.base import TimestampedModel


class DomainEntry(TimestampedModel):
    """Пример сущности для демонстрации миграций ORM."""

    title = models.CharField(max_length=255, verbose_name='заголовок')
    slug = models.SlugField(max_length=255, unique=True, verbose_name='slug')
    body = models.TextField(blank=True, verbose_name='текст')

    class Meta:
        verbose_name = 'запись'
        verbose_name_plural = 'записи'
        ordering = ['-created_at']

    def __str__(self):
        return self.title
