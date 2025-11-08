<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password; // Recommended for strong password rules

class RegisterUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // Typically true for public-facing registration
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            // Name field is required for registration
            'name' => ['required', 'string', 'max:255'],

            // Email must be required, a string, a valid email format, and unique in the 'users' table
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],

            // Password must be required, a string, and meet minimum length (e.g., 8 characters)
            'password' => [
                'required', 
                'string', 
                'min:8',
                // Optional: Use Password::defaults() for stronger built-in Laravel rules
                // Password::defaults(), 
                // And require confirmation for security
                'confirmed', 
            ],
            
            // This is the field that must match the 'password' field due to the 'confirmed' rule
            'password_confirmation' => ['required', 'string'],
        ];
    }
}
