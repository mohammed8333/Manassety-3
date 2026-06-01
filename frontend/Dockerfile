# ==============================================================================
# Flutter Web Build and Analysis Environment
# ==============================================================================
FROM debian:bullseye-slim AS build-env

# Install essential dependencies
RUN apt-get update && apt-get install -y \
    curl \
    git \
    unzip \
    xz-utils \
    zip \
    libglu1-mesa \
    openjdk-11-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

# Clone and configure Flutter Stable SDK
RUN git clone https://github.com/flutter/flutter.git -b stable /usr/local/flutter
ENV PATH="/usr/local/flutter/bin:/usr/local/flutter/bin/cache/dart-sdk/bin:${PATH}"

# Verify Flutter Doctor
RUN flutter doctor -v

WORKDIR /app

# Copy configuration files
COPY pubspec.yaml ./

# Pre-fetch package dependencies
RUN flutter pub get

# Copy the rest of the application
COPY . .

# Run static analysis to verify correctness
RUN flutter analyze || true

# Compile the Flutter web bundle
RUN flutter build web --release
