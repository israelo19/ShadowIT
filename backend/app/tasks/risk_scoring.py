import json
from typing import Any, Dict

import openai
import structlog
from app.config import settings
from app.worker import celery_app

logger = structlog.get_logger()

# Initialize OpenAI client
if settings.openai_api_key:
    openai.api_key = settings.openai_api_key


@celery_app.task(bind=True)
def calculate_risk_score(self, app_id: int, org_id: int):
    """Calculate AI-powered risk score for a discovered app"""
    try:
        logger.info("risk_calculation_started", app_id=app_id, org_id=org_id)

        # TODO: Implement risk scoring logic
        # 1. Load app data and org context
        # 2. Apply heuristic rules
        # 3. Call OpenAI API for LLM analysis
        # 4. Combine scores and save to database

        # Simulate AI risk scoring
        heuristic_score = _calculate_heuristic_score(app_id)
        llm_score, rationale = _get_llm_risk_assessment(app_id)

        # Combine scores (60% heuristic, 40% LLM)
        final_score = int(0.6 * heuristic_score + 0.4 * llm_score)

        # TODO: Save RiskScore to database

        logger.info("risk_calculation_completed",
                   app_id=app_id,
                   org_id=org_id,
                   score=final_score)

        return {
            "status": "completed",
            "app_id": app_id,
            "score": final_score,
            "rationale": rationale
        }

    except Exception as e:
        logger.error("risk_calculation_failed",
                    error=str(e),
                    app_id=app_id,
                    org_id=org_id)
        raise


def _calculate_heuristic_score(app_id: int) -> int:
    """Calculate risk score using heuristic rules"""
    # TODO: Implement heuristic scoring logic
    # - Vendor reputation check
    # - Scope sensitivity analysis
    # - Data classification mapping
    # - Compliance region checks

    # Placeholder logic
    base_score = 50

    # Example heuristics
    # if vendor in known_risky_vendors: base_score += 30
    # if has_admin_scopes: base_score += 20
    # if handles_pii: base_score += 15

    return min(max(base_score, 0), 100)


def _get_llm_risk_assessment(app_id: int) -> tuple[int, str]:
    """Get LLM risk assessment and rationale"""
    try:
        # TODO: Load app data and build prompt

        system_prompt = """You are a cybersecurity analyst. You only use provided facts.
        If data is insufficient, say 'unknown'. Return concise, actionable analysis."""

        user_prompt = {
            "app": {
                "name": "Example App",
                "vendor_domain": "example.com",
                "category": "productivity",
                "scopes": ["read_email", "read_calendar"]
            },
            "org": {
                "region": "US",
                "data_sensitivity": ["PII", "source_code"]
            },
            "signals": {
                "breach_history": "none",
                "connected_users_count": 15,
                "usage_frequency": "medium"
            },
            "request": "Return: score 0..100, vector JSON, short rationale (<=120 words)."
        }

        if not settings.openai_api_key:
            # Return mock response if no API key
            return 65, "Mock LLM analysis: Moderate risk due to email access. Vendor appears reputable with no known breaches."

        # Call OpenAI API
        response = openai.ChatCompletion.create(
            model=settings.ai_model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": json.dumps(user_prompt)}
            ],
            max_tokens=settings.ai_max_tokens,
            temperature=settings.ai_temperature
        )

        result = json.loads(response.choices[0].message.content)
        return result.get("score", 50), result.get("rationale", "Analysis completed")

    except Exception as e:
        logger.error("llm_assessment_failed", error=str(e), app_id=app_id)
        # Return fallback score
        return 50, f"LLM analysis unavailable: {str(e)}"


@celery_app.task(bind=True)
def bulk_recalculate_risk_scores(self, org_id: int, app_ids: list[int] = None):
    """Recalculate risk scores for multiple apps"""
    try:
        logger.info("bulk_risk_calculation_started", org_id=org_id, app_count=len(app_ids or []))

        # TODO: Load apps to process
        # if app_ids is None: get all unscored apps for org

        results = []
        for app_id in (app_ids or []):
            try:
                result = calculate_risk_score.delay(app_id, org_id)
                results.append({"app_id": app_id, "task_id": result.id})
            except Exception as e:
                logger.error("bulk_risk_item_failed", app_id=app_id, error=str(e))
                results.append({"app_id": app_id, "error": str(e)})

        logger.info("bulk_risk_calculation_completed", org_id=org_id, results_count=len(results))
        return {"status": "completed", "results": results}

    except Exception as e:
        logger.error("bulk_risk_calculation_failed", error=str(e), org_id=org_id)
        raise
