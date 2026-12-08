<?php

namespace App\Repositories;

use App\Models\Amenity;

class AmenityRepository extends BaseRepository
{
    public function __construct(Amenity $model)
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

        // Custom Filters for Amenities
        if (request()->has('type') && request()->type !== null && request()->type !== '' && request()->type !== 'all') {
            $query->where(function ($q) {
                $q->where('type', request()->type)
                  ->orWhere('type', 'both');
            });
        }
        if (request()->has('status') && request()->status !== null && request()->status !== '') {
            $query->where('status', filter_var(request()->status, FILTER_VALIDATE_BOOLEAN));
        }

        return $query->orderBy($orderBy, $sortBy)->paginate($perPage, $columns);
    }
}
