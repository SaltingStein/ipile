{{-- Browser-tab icon from Admin → Branding, or the default public/favicon.ico. --}}
@php($faviconUrl = app(\App\Services\BrandingSettings::class)->faviconUrl())
@if ($faviconUrl)
    <link rel="icon" href="{{ $faviconUrl }}">
    @if (str_ends_with(strtolower($faviconUrl), '.png'))
        <link rel="apple-touch-icon" href="{{ $faviconUrl }}">
    @endif
@else
    <link rel="icon" href="{{ asset('favicon.ico') }}">
@endif
