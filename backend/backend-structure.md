# Backend strucure

Backend:
- Users
	- user_id: email
	- name: text
- Movies
	- id: from imdb database api
	- Reviews
		- user: id
		- rating: number
		- content: text
- Conversations
	- conversation_id: id
		- participant_ids: sender_id, receiver1_id, ...
		- last_updated: time
		- messages
			- sender_id: id
			- content: text
			- timestamp: time