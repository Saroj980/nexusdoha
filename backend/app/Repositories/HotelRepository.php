<?php

namespace App\Repositories;

use App\Models\Hotel;

class HotelRepository extends BaseRepository
{
    public function __construct(Hotel $model)
    {
        parent::__construct($model);
    }

    public function paginate($perPage = 15, $columns = ['*'], $orderBy = 'id', $sortBy = 'desc', $searchColumns = [], $searchTerm = null, $relations = [])
    {
        $query = $this->model->with($relations);

        if ($searchTerm && !empty($searchColumns)) {
            $query->where(function ($q) use ($searchTerm, $searchColumns) {
                foreach ($searchColumns as $c) {
                    $q->orWhere($this->model->getTable() . '.' . $c, 'LIKE', "%{$searchTerm}%");
                }
            });
        }

        // Custom Filters for Hotels
        if (request()->has('country_id') && request()->country_id !== null && request()->country_id !== '') {
            $query->where('country_id', request()->country_id);
        }
        if (request()->has('region_id') && request()->region_id !== null && request()->region_id !== '') {
            $query->where('region_id', request()->region_id);
        }
        if (request()->has('city_id') && request()->city_id !== null && request()->city_id !== '') {
            $query->where('city_id', request()->city_id);
        }
        if (request()->has('star_rating') && request()->star_rating !== null && request()->star_rating !== '') {
            $query->where('star_rating', request()->star_rating);
        }
        if (request()->has('status') && request()->status !== null && request()->status !== '') {
            $query->where('status', filter_var(request()->status, FILTER_VALIDATE_BOOLEAN));
        }

        return $query->orderBy($orderBy, $sortBy)->paginate($perPage, $columns);
    }
}
