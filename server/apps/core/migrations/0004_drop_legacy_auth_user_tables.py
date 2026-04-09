# Удаляет таблицы стандартного auth.User, если они были созданы до AUTH_USER_MODEL.

from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('core', '0003_alter_user_groups_alter_user_user_permissions'),
    ]

    operations = [
        migrations.RunSQL(
            'DROP TABLE IF EXISTS auth_user_groups CASCADE;',
            reverse_sql=migrations.RunSQL.noop,
        ),
        migrations.RunSQL(
            'DROP TABLE IF EXISTS auth_user_user_permissions CASCADE;',
            reverse_sql=migrations.RunSQL.noop,
        ),
        migrations.RunSQL(
            'DROP TABLE IF EXISTS auth_user CASCADE;',
            reverse_sql=migrations.RunSQL.noop,
        ),
    ]
