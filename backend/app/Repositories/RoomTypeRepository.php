<?php

namespace App\Repositories;

use App\Models\RoomType;

class RoomTypeRepository extends BaseRepository
{
    public function __construct(RoomType $model)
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

        // Custom Filters for Room Types
        if (request()->has('hotel_id') && request()->hotel_id !== null && request()->hotel_id !== '') {
            $query->where('hotel_id', request()->hotel_id);
        }
        if (request()->has('status') && request()->status !== null && request()->status !== '') {
            $query->where('status', filter_var(request()->status, FILTER_VALIDATE_BOOLEAN));
        }

        return $query->orderBy($orderBy, $sortBy)->paginate($perPage, $columns);
    }
}
