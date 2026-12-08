<?php

namespace App\Services;

use App\Repositories\CityRepository;

class CityService extends BaseService
{
    public function __construct(CityRepository $repository)
    {
        parent::__construct($repository);
    }
}
