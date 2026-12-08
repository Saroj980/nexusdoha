<?php

namespace App\Repositories;

use App\Models\ItineraryDay;

class ItineraryDayRepository extends BaseRepository
{
    public function __construct(ItineraryDay $model)
    {
        parent::__construct($model);
    }
}
