FROM nginx:alpine

# Copia site estático
COPY ./ /usr/share/nginx/html/

EXPOSE 80
