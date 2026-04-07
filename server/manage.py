#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys


def main():
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
    try:
        import django
        from django.core.management import call_command, execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    argv = list(sys.argv)
    if len(argv) == 1:
        argv = [argv[0], 'runserver', '5000']
    elif len(argv) == 2 and argv[1] == 'runserver':
        argv = [argv[0], 'runserver', '5000']

    if len(argv) >= 2 and argv[1] == 'runserver':
        django.setup()
        from django.conf import settings

        if settings.DEBUG:
            call_command('makemigrations', interactive=False, verbosity=1)
            call_command('migrate', interactive=False, verbosity=1)

    execute_from_command_line(argv)


if __name__ == '__main__':
    main()
