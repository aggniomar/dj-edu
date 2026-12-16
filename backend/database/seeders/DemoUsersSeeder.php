<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class DemoUsersSeeder extends Seeder
{
	/**
	 * Run the database seeds.
	 */
	public function run(): void
	{
		// Create 1 admin
		User::create([
			'name' => 'Admin User',
			'email' => 'admin@example.com',
			'password' => Hash::make('password'),
			'role' => 'admin',
		]);

		// Create 5 coaches
		User::factory(5)->create([
			'role' => 'coach',
			'is_verified' => true,
			'password' => Hash::make('password'),
		]);

		// Create 10 students
		User::factory(10)->create([
			'role' => 'student',
			'password' => Hash::make('password'),
		]);
	}
}
