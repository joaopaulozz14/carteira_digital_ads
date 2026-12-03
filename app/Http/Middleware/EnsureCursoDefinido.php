<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureCursoDefinido
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
 
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && $user->tipo === 'ESTUDANTE' && ! $user->curso_id) {
            return redirect()->route('onboarding.curso');
        }

        return $next($request);
    }
}
