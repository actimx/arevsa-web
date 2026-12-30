# Publicación

Hoy: GitHub Pages desde los archivos del repositorio. La versión nueva necesita compilarse, así que **el orden importa**: si se fusiona a `main` con la fuente actual, Pages publicaría el código fuente y el sitio dejaría de funcionar.

1. Configura `SHOP_DEPLOY_KEY` (ver [cotizador](INTEGRACION_COTIZADOR.md)) y confirma que el CI del PR pase.
2. Revisa los [pendientes](PENDIENTES.md).
3. Settings → Pages → Source: **GitHub Actions**. No cambies el dominio personalizado ni el DNS.
4. Fusiona el PR.
5. Actions → **Publicar** → Run workflow (rama `main`).
6. Comprueba `/`, `/minisplits/`, `/cotizar/?s=205`, HTTPS y el dominio.

## Reversión
- Falla después de publicar una versión nueva: `git revert` en `main` y ejecuta Publicar.
- Volver al sitio anterior: Settings → Pages → Source: *Deploy from a branch*, apuntando a una rama creada desde `fc9c85d` (`git push origin fc9c85d:refs/heads/sitio-anterior`), y confirma que el dominio siga configurado.
