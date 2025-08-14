#!/usr/bin/env python3
"""
Seed script to populate the database with demo data
"""
import os
import sys
from datetime import datetime, timedelta
from random import choice, randint

# Add the app directory to the path
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from app.database import Base, SessionLocal, engine
from app.models import *
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def create_demo_data():
    """Create demo organization with users and sample data"""
    db = SessionLocal()

    try:
        # Check if demo organization already exists
        existing_org = db.query(Organization).filter_by(slug="demo-security-corp").first()
        if existing_org:
            print(f"Demo organization already exists: {existing_org.name} (ID: {existing_org.id})")
            print("Skipping demo data creation. If you want to recreate it, delete the database first.")
            return

        # Create demo organization
        demo_org = Organization(
            name="Demo Security Corp",
            slug="demo-security-corp",
            plan_tier="enterprise",
            region="US"
        )
        db.add(demo_org)
        db.flush()

        print(f"Created demo organization: {demo_org.name} (ID: {demo_org.id})")

        # Create demo users
        users_data = [
            {
                "email": "admin@demo.com",
                "name": "Admin User",
                "role": "org_admin",
                "password": "password"
            },
            {
                "email": "analyst@demo.com",
                "name": "Security Analyst",
                "role": "security_analyst",
                "password": "password"
            },
            {
                "email": "viewer@demo.com",
                "name": "Viewer User",
                "role": "viewer",
                "password": "password"
            }
        ]

        demo_users = []
        for user_data in users_data:
            user = User(
                org_id=demo_org.id,
                email=user_data["email"],
                name=user_data["name"],
                role=user_data["role"],
                hashed_password=pwd_context.hash(user_data["password"]),
                auth_provider="email"
            )
            db.add(user)
            demo_users.append(user)

        db.flush()
        print(f"Created {len(demo_users)} demo users")

        # Create sample discovered apps
        sample_apps = [
            {
                "name": "Slack",
                "category": "communication",
                "vendor_domain": "slack.com",
                "usage_frequency": "high",
                "users_count": 45,
                "status": "approved"
            },
            {
                "name": "Zoom",
                "category": "communication",
                "vendor_domain": "zoom.us",
                "usage_frequency": "high",
                "users_count": 38,
                "status": "approved"
            },
            {
                "name": "Dropbox",
                "category": "storage",
                "vendor_domain": "dropbox.com",
                "usage_frequency": "medium",
                "users_count": 22,
                "status": "unreviewed"
            },
            {
                "name": "GitHub",
                "category": "development",
                "vendor_domain": "github.com",
                "usage_frequency": "high",
                "users_count": 15,
                "status": "approved"
            },
            {
                "name": "Figma",
                "category": "productivity",
                "vendor_domain": "figma.com",
                "usage_frequency": "medium",
                "users_count": 12,
                "status": "unreviewed"
            },
            {
                "name": "Suspicious Tool",
                "category": "other",
                "vendor_domain": "sketchy-vendor.com",
                "usage_frequency": "low",
                "users_count": 3,
                "status": "denied"
            },
            {
                "name": "Notion",
                "category": "productivity",
                "vendor_domain": "notion.so",
                "usage_frequency": "medium",
                "users_count": 18,
                "status": "approved"
            },
            {
                "name": "Canva",
                "category": "productivity",
                "vendor_domain": "canva.com",
                "usage_frequency": "medium",
                "users_count": 8,
                "status": "unreviewed"
            },
            {
                "name": "Miro",
                "category": "productivity",
                "vendor_domain": "miro.com",
                "usage_frequency": "low",
                "users_count": 6,
                "status": "unreviewed"
            },
            {
                "name": "HubSpot",
                "category": "marketing",
                "vendor_domain": "hubspot.com",
                "usage_frequency": "medium",
                "users_count": 14,
                "status": "approved"
            }
        ]

        discovered_apps = []
        for app_data in sample_apps:
            days_ago = randint(1, 90)
            first_seen = datetime.utcnow() - timedelta(days=days_ago)
            last_seen = datetime.utcnow() - timedelta(days=randint(0, days_ago))

            app = DiscoveredApp(
                org_id=demo_org.id,
                name=app_data["name"],
                category=app_data["category"],
                vendor_domain=app_data["vendor_domain"],
                usage_frequency=app_data["usage_frequency"],
                connected_users_count=app_data["users_count"],
                status=app_data["status"],
                first_seen_at=first_seen,
                last_seen_at=last_seen
            )
            db.add(app)
            discovered_apps.append(app)

        db.flush()
        print(f"Created {len(discovered_apps)} sample discovered apps")

        # Create sample risk scores
        for app in discovered_apps:
            # Generate realistic risk scores based on app characteristics
            base_score = 30

            if app.vendor_domain == "sketchy-vendor.com":
                base_score = 85
            elif app.status == "approved":
                base_score = randint(20, 50)
            else:
                base_score = randint(40, 80)

            risk_score = RiskScore(
                org_id=demo_org.id,
                discovered_app_id=app.id,
                score_int=base_score,
                vector_json={
                    "vendor_risk": randint(10, 90) / 100,
                    "scope_risk": randint(10, 90) / 100,
                    "usage_risk": randint(10, 90) / 100,
                    "data_risk": randint(10, 90) / 100
                },
                llm_rationale_text=f"Risk assessment for {app.name}: Moderate risk based on vendor reputation and scope requirements.",
                model_version="1.0"
            )
            db.add(risk_score)

        print("Created risk scores for all apps")

        # Create sample policies
        sample_policies = [
            {
                "name": "Block High-Risk Vendors",
                "description": "Automatically deny apps from vendors with known security issues",
                "rule_json": {
                    "conditions": [
                        {"field": "vendor_domain", "operator": "in", "value": ["sketchy-vendor.com", "risky-app.com"]}
                    ],
                    "action": "deny"
                },
                "severity": "high"
            },
            {
                "name": "Require Approval for Admin Scopes",
                "description": "Apps requesting admin permissions require manual approval",
                "rule_json": {
                    "conditions": [
                        {"field": "scopes", "operator": "contains", "value": "admin"}
                    ],
                    "action": "require_approval"
                },
                "severity": "medium"
            }
        ]

        for policy_data in sample_policies:
            policy = Policy(
                org_id=demo_org.id,
                name=policy_data["name"],
                description=policy_data["description"],
                rule_json=policy_data["rule_json"],
                severity=policy_data["severity"],
                enabled=True
            )
            db.add(policy)

        print("Created sample policies")

        # Create sample alerts
        sample_alerts = [
            {
                "type": "high_risk_app",
                "severity": "high",
                "title": "High-risk application detected",
                "body": f"Application 'Suspicious Tool' has been flagged with a risk score of 85. Review required.",
                "status": "new"
            },
            {
                "type": "new_app_detected",
                "severity": "medium",
                "title": "New applications discovered",
                "body": "3 new applications have been detected in the last 24 hours.",
                "status": "new"
            }
        ]

        for alert_data in sample_alerts:
            alert = Alert(
                org_id=demo_org.id,
                type=alert_data["type"],
                severity=alert_data["severity"],
                title=alert_data["title"],
                body=alert_data["body"],
                status=alert_data["status"]
            )
            db.add(alert)

        print("Created sample alerts")

        # Create audit log entries
        audit_entries = [
            {
                "actor_user_id": demo_users[0].id,
                "action": "app_approved",
                "entity_type": "discovered_app",
                "entity_id": discovered_apps[0].id,
                "after_json": {"status": "approved"}
            },
            {
                "actor_user_id": demo_users[1].id,
                "action": "policy_created",
                "entity_type": "policy",
                "entity_id": 1,
                "after_json": {"name": "Block High-Risk Vendors"}
            }
        ]

        for entry_data in audit_entries:
            audit_log = AuditLog(
                org_id=demo_org.id,
                actor_user_id=entry_data["actor_user_id"],
                action=entry_data["action"],
                entity_type=entry_data["entity_type"],
                entity_id=entry_data["entity_id"],
                after_json=entry_data["after_json"],
                ip="127.0.0.1",
                user_agent="seed-script"
            )
            db.add(audit_log)

        print("Created audit log entries")

        # Commit all changes
        db.commit()

        print("\n✅ Demo data created successfully!")
        print("\nDemo Credentials:")
        print("- Admin: admin@demo.com / password")
        print("- Analyst: analyst@demo.com / password")
        print("- Viewer: viewer@demo.com / password")
        print(f"\nOrganization: {demo_org.name}")
        print(f"Apps created: {len(discovered_apps)}")

    except Exception as e:
        db.rollback()
        print(f"❌ Error creating demo data: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)

    print("Seeding demo data...")
    create_demo_data()
