<?php

namespace App\Repositories;

use Illuminate\Database\Eloquent\Model;

abstract class BaseRepository
{
    /**
     * @var Model
     */
    protected $model;

    /**
     * BaseRepository constructor.
     *
     * @param Model $model
     */
    public function __construct(Model $model)
    {
        $this->model = $model;
    }

    /**
     * @param array $columns
     * @return \Illuminate\Database\Eloquent\Collection|Model[]
     */
    public function all(array $columns = ['*'])
    {
        return $this->model->all($columns);
    }

    /**
     * @param int $id
     * @return Model
     */
    public function find($id)
    {
        return $this->model->findOrFail($id);
    }

    /**
     * @param array $data
     * @return Model
     */
    public function create(array $data)
    {
        return $this->model->create($data);
    }

    /**
     * @param int $id
     * @param array $data
     * @return Model
     */
    public function update($id, array $data)
    {
        $record = $this->find($id);
        $record->update($data);
        return $record;
    }

    /**
     * @param int $id
     * @return bool|null
     */
    public function delete($id)
    {
        $record = $this->find($id);
        return $record->delete();
    }

    /**
     * Paginate results
     * 
     * @param int $perPage
     * @param array $columns
     * @param string $orderBy
     * @param string $sortBy
     * @param array $searchColumns
     * @param string|null $searchTerm
     * @param array $relations
     */
    public function paginate($perPage = 15, $columns = ['*'], $orderBy = 'id', $sortBy = 'desc', $searchColumns = [], $searchTerm = null, $relations = [])
    {
        $query = $this->model->with($relations);

        if ($searchTerm && !empty($searchColumns)) {
            $query->where(function ($q) use ($searchTerm, $searchColumns) {
                foreach ($searchColumns as $c) {
                    $q->orWhere($c, 'LIKE', "%{$searchTerm}%");
                }
            });
        }

        return $query->orderBy($orderBy, $sortBy)->paginate($perPage, $columns);
    }
}
