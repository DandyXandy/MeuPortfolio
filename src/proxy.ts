import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { ES_ONLY_PATHS, routing } from './i18n/routing';

const handleI18n = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Sin idioma en la URL, next-intl elige según el navegador: alguien con el
  // celular en portugués caería en un 404. Estas páginas van siempre a /es.
  if (ES_ONLY_PATHS.includes(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/es${pathname}`;
    return NextResponse.redirect(url, 308);
  }

  const response = handleI18n(request);

  // next-intl manda un header Link con hreflang de los 3 idiomas; aquí
  // apuntaría a versiones pt/en que no existen.
  if (ES_ONLY_PATHS.some((path) => pathname === `/es${path}`)) {
    response.headers.delete('link');
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
