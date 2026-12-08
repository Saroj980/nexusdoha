<?php

namespace App\Services;

use App\Repositories\BaseRepository;
use Spatie\MediaLibrary\HasMedia;

abstract class BaseService
{
    /**
     * @var BaseRepository
     */
    protected $repository;

    /**
     * BaseService constructor.
     *
     * @param BaseRepository $repository
     */
    public function __construct(BaseRepository $repository)
    {
        $this->repository = $repository;
    }

    public function getAll()
    {
        return $this->repository->all();
    }

    public function getById($id)
    {
        return $this->repository->find($id);
    }

    public function getPaginated($request, $searchColumns = [], $relations = [])
    {
        $perPage = $request->input('per_page', 15);
        $orderBy = $request->input('order_by', 'id');
        $sortBy = $request->input('sort_by', 'desc');
        $searchTerm = $request->input('search', null);

        return $this->repository->paginate($perPage, ['*'], $orderBy, $sortBy, $searchColumns, $searchTerm, $relations);
    }

    public function create(array $data)
    {
        return $this->repository->create($data);
    }

    public function update($id, array $data)
    {
        return $this->repository->update($id, $data);
    }

    public function delete($id)
    {
        return $this->repository->delete($id);
    }

    public function toggleStatus($id)
    {
        $record = $this->repository->find($id);
        if (isset($record->status)) {
            $record->status = !$record->status;
            $record->save();
        }
        return $record;
    }

    public function uploadImage($id, $file, $collectionName = 'default')
    {
        $record = $this->repository->find($id);
        if ($record instanceof HasMedia) {
            $record->clearMediaCollection($collectionName);
            return $record->addMedia($file)->toMediaCollection($collectionName);
        }
        return null;
    }
}
