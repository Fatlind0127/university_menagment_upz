<?php

namespace Tests\Feature;

use Tests\TestCase;

class HealthEndpointTest extends TestCase
{
    public function test_api_health_checks_the_configured_database_connection(): void
    {
        $this->getJson('/api/health')
            ->assertOk()
            ->assertJson([
                'status' => 'ok',
                'service' => 'UPZ University API',
                'database' => 'connected',
            ])
            ->assertJsonStructure(['checkedAt']);
    }

    public function test_versioned_api_health_endpoint_is_available(): void
    {
        $this->getJson('/api/v1/health')
            ->assertOk()
            ->assertJson([
                'status' => 'ok',
                'service' => 'UPZ University API',
                'database' => 'connected',
            ]);
    }
}
