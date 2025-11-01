import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import './Profile.css';

export default function Profile({ session, onBack }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    bio: '',
    favorite_genre: '',
    favorite_artist: '',
  });

  useEffect(() => {
    if (session?.user) {
      fetchProfile();
    }
  }, [session]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error) {
        // If profile doesn't exist, create one
        if (error.code === 'PGRST116') {
          await createProfile();
        } else if (
          error.code === '42P01' || 
          error.message?.includes('relation') || 
          error.message?.includes('does not exist') ||
          error.message?.includes('schema cache') ||
          error.message?.includes('Could not find the table')
        ) {
          // Table doesn't exist or schema cache issue
          console.error('❌ Profiles table error:', error.message);
          alert(
            'Database setup required!\n\n' +
            '1. Run the supabase-migration.sql file in Supabase SQL Editor\n' +
            '2. Refresh schema cache: Run "NOTIFY pgrst, \'reload schema\';" in SQL Editor\n' +
            '3. Wait 10-20 seconds, then refresh this page\n\n' +
            'See SETUP_INSTRUCTIONS.md for detailed steps.'
          );
        } else {
          console.error('Error fetching profile:', error);
          // Show user-friendly error
          if (error.message) {
            console.error('Error details:', error.message);
          }
        }
      } else {
        setProfile(data);
        setFormData({
          first_name: data.first_name || '',
          last_name: data.last_name || '',
          username: data.username || '',
          bio: data.bio || '',
          favorite_genre: data.favorite_genre || '',
          favorite_artist: data.favorite_artist || '',
        });
      }
    } catch (error) {
      console.error('Error:', error);
      if (error.message?.includes('Failed to fetch') || error.message?.includes('NetworkError')) {
        alert('Network error: Please check your Supabase connection and credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const createProfile = async () => {
    try {
      // Use upsert instead of insert to handle existing profiles
      const { data, error } = await supabase
        .from('profiles')
        .upsert({
          id: session.user.id,
          first_name: session.user.user_metadata?.first_name || '',
          last_name: session.user.user_metadata?.last_name || '',
        }, {
          onConflict: 'id'
        })
        .select()
        .single();

      if (error) {
        // Check if it's a duplicate key error (profile already exists)
        if (
          error.code === '23505' || 
          error.message?.includes('duplicate key') ||
          error.message?.includes('unique constraint')
        ) {
          // Profile already exists, just fetch it
          console.log('Profile already exists, fetching...');
          await fetchProfile();
          return;
        }
        
        if (
          error.code === '42P01' || 
          error.message?.includes('relation') || 
          error.message?.includes('does not exist') ||
          error.message?.includes('schema cache') ||
          error.message?.includes('Could not find the table')
        ) {
          alert(
            'Database setup required!\n\n' +
            '1. Run the supabase-migration.sql file in Supabase SQL Editor\n' +
            '2. Refresh schema cache: Run "NOTIFY pgrst, \'reload schema\';" in SQL Editor\n' +
            '3. Wait 10-20 seconds, then try again\n\n' +
            'See SETUP_INSTRUCTIONS.md for detailed steps.'
          );
        } else {
          throw error;
        }
      } else {
        setProfile(data);
      }
    } catch (error) {
      console.error('Error creating profile:', error);
      // If it's a duplicate, just try to fetch the existing profile
      if (
        error.code === '23505' || 
        error.message?.includes('duplicate key') ||
        error.message?.includes('unique constraint')
      ) {
        await fetchProfile();
      } else {
        alert(error.message || 'Failed to create profile. Please check your database setup.');
      }
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      const { error } = await supabase
        .from('profiles')
        .update(formData)
        .eq('id', session.user.id);

      if (error) throw error;

      await fetchProfile();
      setEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.message || 'Error updating profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="profile-card">
          <div className="loading-spinner">Loading profile...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <button className="back-button" onClick={onBack}>
            ← Back
          </button>
          <h1>My Profile</h1>
          <div className="profile-avatar">
            <div className="avatar-circle">
              {profile?.first_name?.[0]?.toUpperCase() || 
               profile?.username?.[0]?.toUpperCase() || 
               session?.user?.email?.[0]?.toUpperCase() || 
               'U'}
            </div>
          </div>
        </div>

        {!editing ? (
          <div className="profile-content">
            <div className="profile-info">
              <div className="info-row">
                <span className="info-label">Name:</span>
                <span className="info-value">
                  {profile?.first_name || ''} {profile?.last_name || ''}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Username:</span>
                <span className="info-value">{profile?.username || 'Not set'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email:</span>
                <span className="info-value">{session?.user?.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Bio:</span>
                <span className="info-value">{profile?.bio || 'No bio yet'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Favorite Genre:</span>
                <span className="info-value">{profile?.favorite_genre || 'Not set'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Favorite Artist:</span>
                <span className="info-value">{profile?.favorite_artist || 'Not set'}</span>
              </div>
            </div>
            <button className="edit-button" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          </div>
        ) : (
          <form className="profile-form" onSubmit={handleUpdateProfile}>
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                className="form-input form-textarea"
                rows="4"
                placeholder="Tell us about yourself..."
              />
            </div>
            <div className="form-group">
              <label>Favorite Genre</label>
              <input
                type="text"
                name="favorite_genre"
                value={formData.favorite_genre}
                onChange={handleInputChange}
                className="form-input"
                placeholder="e.g., Pop, Rock, Jazz..."
              />
            </div>
            <div className="form-group">
              <label>Favorite Artist</label>
              <input
                type="text"
                name="favorite_artist"
                value={formData.favorite_artist}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Your favorite music artist..."
              />
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => {
                  setEditing(false);
                  fetchProfile();
                }}
                disabled={updating}
              >
                Cancel
              </button>
              <button type="submit" className="save-button" disabled={updating}>
                {updating ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

