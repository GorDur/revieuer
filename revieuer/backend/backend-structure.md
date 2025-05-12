# Backend strucure

Backend:
- Users
	- user_id: id
		- name: text
		- email: text
- Movies
	- id: from imdb database api
	- Reviews
		- user: id
		- review: text
		- votes
			- total: number
			- list of voted users (id): list/array