import { useState, FormEventHandler } from 'react';
import { useForm } from '@inertiajs/react';

interface ProfileIdentityUser {
    id: number;
    name: string;
    email: string;
    member_since: string;
}

interface ProfileIdentityCardProps {
    user: ProfileIdentityUser;
}

export default function ProfileIdentityCard({ user }: ProfileIdentityCardProps) {
    const [isEditing, setIsEditing] = useState(false);

    const { data, setData, patch, processing, errors } = useForm({
        name: user.name,
    });

    const handleUpdateName: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('profile.update'), {
            onSuccess: () => setIsEditing(false),
        });
    };

    const initial = user.name ? user.name.charAt(0).toUpperCase() : 'U';

    return (
        <div className="rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#29243A]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    {/* Avatar Badge */}
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-charcoal bg-mint text-charcoal font-heading text-2xl font-bold shadow-[2px_2px_0px_#29243A] select-none">
                        {initial}
                    </div>

                    {/* User Identity Details */}
                    <div>
                        {!isEditing ? (
                            <div className="flex items-center gap-2.5">
                                <h1 className="font-heading text-2xl font-bold text-charcoal">
                                    {user.name}
                                </h1>
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className="inline-flex items-center gap-1 text-xs font-bold text-muted hover:text-purple underline underline-offset-2 transition-colors cursor-pointer select-none"
                                    title="Edit display name"
                                >
                                    <svg
                                        className="h-3 w-3"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                                    </svg>
                                    <span>Edit</span>
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleUpdateName} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="rounded-lg border-2 border-charcoal px-2.5 py-1 text-sm font-bold text-charcoal focus:outline-none focus:ring-2 focus:ring-purple"
                                    required
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg border-2 border-charcoal bg-purple px-2.5 py-1 text-xs font-bold text-white cursor-pointer select-none disabled:opacity-50"
                                >
                                    Save
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="text-xs font-bold text-muted hover:text-charcoal cursor-pointer select-none"
                                >
                                    Cancel
                                </button>
                            </form>
                        )}

                        {errors.name && (
                            <p className="text-xs font-bold text-red-600 mt-1">{errors.name}</p>
                        )}

                        <p className="font-sans text-xs text-muted">{user.email}</p>
                        <p className="font-sans text-[11px] text-muted/70 mt-0.5">
                            Member since {user.member_since}
                        </p>
                    </div>
                </div>

                {/* Account Tag */}
                <div className="self-start sm:self-center">
                    <span className="rounded-full border border-charcoal/20 bg-cream px-3 py-1 font-sans text-xs font-semibold text-muted">
                        Student Account
                    </span>
                </div>
            </div>
        </div>
    );
}

