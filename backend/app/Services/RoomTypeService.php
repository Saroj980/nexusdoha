<?php

namespace App\Services;

use App\Repositories\RoomTypeRepository;
use Spatie\MediaLibrary\HasMedia;

class RoomTypeService extends BaseService
{
    public function __construct(RoomTypeRepository $repository)
    {
        parent::__construct($repository);
    }

    public function create(array $data)
    {
        $amenities = isset($data['amenities']) ? $data['amenities'] : [];
        unset($data['amenities']);

        $roomType = parent::create($data);
        $roomType->amenities()->sync($amenities);

        return $roomType;
    }

    public function update($id, array $data)
    {
        $amenities = isset($data['amenities']) ? $data['amenities'] : [];
        unset($data['amenities']);

        $roomType = parent::update($id, $data);
        $roomType->amenities()->sync($amenities);

        return $roomType;
    }

    public function uploadGallery($id, array $files, $collectionName = 'gallery')
    {
        $record = $this->repository->find($id);
        if ($record instanceof HasMedia) {
            foreach ($files as $file) {
                $record->addMedia($file)->toMediaCollection($collectionName);
            }
        }
        return $record;
    }

    public function removeGalleryImage($id, $mediaId)
    {
        $record = $this->repository->find($id);
        if ($record instanceof HasMedia) {
            $media = $record->media()->where('id', $mediaId)->first();
            if ($media) {
                $media->delete();
            }
        }
    }
}
