<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Access denied</title>
    @include('partials.favicon')
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-slate-950 text-white antialiased">
    <main class="mx-auto flex min-h-screen max-w-xl items-center justify-center px-6">
        <div class="rounded-2xl border border-red-500/40 bg-slate-900 p-8 text-center shadow-xl">
            <p class="text-sm uppercase tracking-[0.3em] text-red-400">403</p>
            <h1 class="mt-4 text-3xl font-bold">Access denied</h1>
            <p class="mt-4 text-slate-300">Your account has been suspended or blocked from this area.</p>
        </div>
    </main>
</body>
</html>
