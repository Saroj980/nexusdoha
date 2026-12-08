<?php

namespace App\Services;

use App\Repositories\RegionRepository;

class RegionService extends BaseService
{
    public function __construct(RegionRepository $repository)
    {
        parent::__construct($repository);
    }
}
