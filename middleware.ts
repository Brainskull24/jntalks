import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const ProtectedRoutes = createRouteMatcher([
  '/',
  '/upcoming',
  '/previous',
  '/recordings',
  '/personalroom',
  '/meeting(.*)'
])

// const isIgnoredRoutes = createRouteMatcher([
//   '/signin', '/signup'
// ])

export default clerkMiddleware((auth,req)=>{
    if(ProtectedRoutes(req)) auth().protect();
    // if(!isIgnoredRoutes(req)) auth().protect();
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};