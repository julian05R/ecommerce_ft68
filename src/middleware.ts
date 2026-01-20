import {NextResponse, NextRequest} from 'next/server';

export function middleware(request: NextRequest) {
    const {pathname} = request.nextUrl;

    if((pathname === '/dashboard' || pathname === '/cart') && !request.cookies.get('usersSession')?.value) {
        return NextResponse.redirect(new URL('/', request.url));
    } else 
        return NextResponse.next();
    } 

