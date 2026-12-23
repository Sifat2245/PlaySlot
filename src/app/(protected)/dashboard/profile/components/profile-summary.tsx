"use client";

import Image from "next/image";
import { useState } from "react";
import { Pencil, Store, UserRound, Trophy } from "lucide-react";
import { displayDate } from "@/lib/player";
import { Avatar, useProfile } from "../../components/dashboard-shell";
import { Badge } from "../../components/common";
import ProfileEditor from "./profile-editor";

export default function ProfileSummary() {
  const { profile: p, role } = useProfile();
  const [editing, setEditing] = useState(false);

  return (
    <>
      <section className="dash-box profile-panel">
        <div className="profile-header">
          <Avatar profile={p} />
          <div>
            <div className="profile-name">
              <h2>{p.name}</h2>
              <Badge value="Active" />
            </div>
            <p className="dash-help">
              {role} · Member since {displayDate(p.memberSince)}
            </p>
          </div>
          <button className="dash-button" onClick={() => setEditing(true)}>
            <Pencil size={16} />
            Edit profile
          </button>
        </div>
        <div className="profile-columns">
          <div>
            <h3>
              <UserRound />
              Personal information
            </h3>
            <dl className="profile-data">
              <div>
                <dt>Email address</dt>
                <dd>{p.email}</dd>
              </div>
              <div>
                <dt>Phone number</dt>
                <dd>{p.phone || "Not provided"}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{p.address || "Not provided"}</dd>
              </div>
            </dl>
          </div>
          {role === "Owner" ? (
            <div>
              <h3>
                {p.logo ? (
                  <Image
                    src={p.logo}
                    width={32}
                    height={32}
                    className="size-8 object-contain"
                    alt="Business logo"
                    unoptimized
                  />
                ) : (
                  <Store />
                )}
                Business information
              </h3>
              <dl className="profile-data">
                <div>
                  <dt>Business name</dt>
                  <dd>{p.business || "Not provided"}</dd>
                </div>
                <div>
                  <dt>Contact number</dt>
                  <dd>{p.businessPhone || "Not provided"}</dd>
                </div>
                <div>
                  <dt>Business address</dt>
                  <dd>{p.businessAddress || "Not provided"}</dd>
                </div>
              </dl>
            </div>
          ) : (
            role === "Player" && (
              <div>
                <h3>
                  <Trophy />
                  Preferred sports
                </h3>
                <div className="profile-sports">
                  {p.sports.length
                    ? p.sports.map((s) => <span key={s}>{s}</span>)
                    : "No sports selected"}
                </div>
              </div>
            )
          )}
        </div>
      </section>
      {editing && <ProfileEditor close={() => setEditing(false)} />}
    </>
  );
}
