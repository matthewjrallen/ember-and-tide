FROM python:3.13-slim
WORKDIR /journal
ENV PYTHONUNBUFFERED=1
COPY readings.py .
USER 65534
CMD ["python", "readings.py"]
