<?php

namespace App\Services;

use App\Repositories\AmenityRepository;

class AmenityService extends BaseService
{
    public function __construct(AmenityRepository $repository)
    {
        parent::__construct($repository);
    }
}
