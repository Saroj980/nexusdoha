<?php

namespace App\Services;

use App\Repositories\HotelRepository;
use Spatie\MediaLibrary\HasMedia;

class HotelService extends BaseService
{
    public function __construct(HotelRepository $repository)
    {
        parent::__construct($repository);
    }

    public function create(array $data)
    {
        $amenities = isset($data['amenities']) ? $data['amenities'] : [];
        unset($data['amenities']);

        $hotel = parent::create($data);
        $hotel->amenities()->sync($amenities);

        return $hotel;
    }

    public function update($id, array $data)
    {
        $amenities = isset($data['amenities']) ? $data['amenities'] : [];
        unset($data['amenities']);

        $hotel = parent::update($id, $data);
        $hotel->amenities()->sync($amenities);

        return $hotel;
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
