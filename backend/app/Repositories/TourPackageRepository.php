<?php

namespace App\Repositories;

use App\Models\TourPackage;

class TourPackageRepository extends BaseRepository
{
    public function __construct(TourPackage $model)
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

        // Custom filters
        if (request()->has('country_id') && request()->country_id !== null && request()->country_id !== '') {
            $query->where('country_id', request()->country_id);
        }
        if (request()->has('region_id') && request()->region_id !== null && request()->region_id !== '') {
            $query->where('region_id', request()->region_id);
        }
        if (request()->has('category_id') && request()->category_id !== null && request()->category_id !== '') {
            $query->where('category_id', request()->category_id);
        }
        if (request()->has('featured') && request()->featured !== null && request()->featured !== '') {
            $query->where('featured', filter_var(request()->featured, FILTER_VALIDATE_BOOLEAN));
        }
        if (request()->has('status') && request()->status !== null && request()->status !== '') {
            $query->where('status', filter_var(request()->status, FILTER_VALIDATE_BOOLEAN));
        }
        if (request()->has('visibility') && request()->visibility !== null && request()->visibility !== '') {
            $query->where('visibility', request()->visibility);
        }
        if (request()->has('min_price') && request()->min_price !== null && request()->min_price !== '') {
            $query->where('price', '>=', request()->min_price);
        }
        if (request()->has('max_price') && request()->max_price !== null && request()->max_price !== '') {
            $query->where('price', '<=', request()->max_price);
        }
        if (request()->has('min_duration') && request()->min_duration !== null && request()->min_duration !== '') {
            $query->where('duration', '>=', request()->min_duration);
        }
        if (request()->has('max_duration') && request()->max_duration !== null && request()->max_duration !== '') {
            $query->where('duration', '<=', request()->max_duration);
        }

        return $query->orderBy($orderBy, $sortBy)->paginate($perPage, $columns);
    }
}
