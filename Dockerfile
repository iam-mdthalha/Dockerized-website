# Use official Nginx image as base
FROM nginx:alpine

# Copy website files to Nginx default directory
COPY index.html /usr/share/nginx/html/
COPY styles.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Expose port 80 to access the website
EXPOSE 80

# Nginx runs automatically when container starts
# No CMD needed - the base image already has it