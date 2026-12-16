<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Genre;

class GenreSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $defaults = [
            ['name' => 'EDM', 'slug' => 'edm', 'is_active' => true],
            ['name' => 'House', 'slug' => 'house', 'is_active' => true],
            ['name' => 'Techno', 'slug' => 'techno', 'is_active' => true],
            ['name' => 'Hip-Hop', 'slug' => 'hip-hop', 'is_active' => true],
            ['name' => 'Trap', 'slug' => 'trap', 'is_active' => true],
            ['name' => 'Drum & Bass', 'slug' => 'drum-and-bass', 'is_active' => true],
            ['name' => 'Reggaeton', 'slug' => 'reggaeton', 'is_active' => true],
            ['name' => 'Afrobeat', 'slug' => 'afrobeat', 'is_active' => true],
            ['name' => 'Lo-fi', 'slug' => 'lo-fi', 'is_active' => true],
            ['name' => 'Experimental', 'slug' => 'experimental', 'is_active' => true],
        ];

        foreach ($defaults as $g) {
            Genre::firstOrCreate(['slug' => $g['slug']], $g);
        }
    }
}
