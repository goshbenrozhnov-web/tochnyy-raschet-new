package ru.tochnyyraschet.domschet

import android.app.Activity
import android.os.Bundle
import android.graphics.Typeface
import android.view.ViewGroup
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.Spinner
import android.widget.TextView
import java.util.Locale
import kotlin.math.ceil

class MainActivity : Activity() {
    private data class Calc(val title: String, val unit: String, val factor: Double, val waste: Double, val note: String)
    private val calcs = listOf(
        Calc("Обои", "рулонов", 5.2, 0.10, "Условная площадь рулона 5,2 м²"),
        Calc("Краска", "литров", 8.0, 0.10, "Ориентир 8 м² на литр за один слой"),
        Calc("Плитка", "м²", 1.0, 0.10, "Запас на подрезку 10%"),
        Calc("Штукатурка", "кг", 8.0, 0.0, "Расход зависит от толщины слоя"),
        Calc("Ламинат", "м²", 1.0, 0.08, "Запас на подрезку 8%"),
        Calc("Линолеум", "м²", 1.0, 0.07, "Запас на подрезку 7%"),
        Calc("Бетон", "м³", 1.0, 0.05, "Запас 5%"),
        Calc("Стяжка", "кг", 18.0, 0.0, "Условный расход при слое 1 см"),
        Calc("Гипсокартон", "листов", 3.0, 0.10, "Условная площадь листа 3 м²"),
        Calc("Утеплитель", "м²", 1.0, 0.10, "Запас 10%"),
        Calc("Стоимость ремонта", "м²", 1.0, 0.0, "Пока отображается площадь; сметный модуль добавим отдельно")
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val navy = 0xFF172B4D.toInt()
        val blue = 0xFF2563EB.toInt()
        val scroll = ScrollView(this)
        val page = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(24), dp(20), dp(28))
            setBackgroundColor(0xFFF3F6FB.toInt())
        }
        scroll.addView(page)

        page.addView(label("◈ ДОМСЧЁТ", 25f, navy, true))
        page.addView(label("Строительные калькуляторы", 15f, 0xFF52627A.toInt(), false))
        page.addView(label("Выбери расчёт", 14f, navy, true))
        val spinner = Spinner(this)
        spinner.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_dropdown_item, calcs.map { it.title })
        page.addView(spinner, params())

        page.addView(label("Длина помещения, м", 14f, navy, true))
        val length = field("Например, 5")
        page.addView(length, params())
        page.addView(label("Ширина помещения, м", 14f, navy, true))
        val width = field("Например, 4")
        page.addView(width, params())
        page.addView(label("Дополнительное значение", 14f, navy, true))
        val extra = field("Слои краски / толщина слоя")
        page.addView(extra, params())

        val button = Button(this).apply { text = "Рассчитать"; setTextColor(-1); setBackgroundColor(blue) }
        val output = label("Результат появится здесь", 19f, navy, true)
        val details = label("", 13f, 0xFF52627A.toInt(), false)
        page.addView(button, params().apply { topMargin = dp(16); bottomMargin = dp(12) })
        page.addView(output, params())
        page.addView(details, params())

        button.setOnClickListener {
            val l = number(length)
            val w = number(width)
            if (l <= 0.0 || w <= 0.0) {
                output.text = "Введи длину и ширину больше нуля."
                details.text = ""
                return@setOnClickListener
            }
            val item = calcs[spinner.selectedItemPosition]
            val area = l * w
            val extraValue = number(extra)
            val raw = when (item.title) {
                "Краска" -> area / item.factor * (if (extraValue > 0) extraValue else 2.0)
                "Штукатурка" -> area * (if (extraValue > 0) extraValue else 1.0) * item.factor
                "Стяжка" -> area * (if (extraValue > 0) extraValue else 5.0) * item.factor
                "Бетон" -> area * (if (extraValue > 0) extraValue else 0.1) * (1.0 + item.waste)
                "Гипсокартон" -> area / item.factor * (1.0 + item.waste)
                "Стоимость ремонта" -> area
                else -> area / item.factor * (1.0 + item.waste)
            }
            val amount = if (item.title == "Бетон") String.format(Locale("ru"), "%.2f", raw) else ceil(raw).toLong().toString()
            output.text = amount + " " + item.unit
            details.text = item.note + ". Площадь пола: " + String.format(Locale("ru"), "%.2f", area) + " м². Расчёт ориентировочный."
        }

        page.addView(label("ДомСчёт • версия 0.1.0", 12f, 0xFF718096.toInt(), false).apply {
            setPadding(0, dp(24), 0, 0)
        }, params())
        setContentView(scroll)
    }

    private fun label(value: String, size: Float, color: Int, bold: Boolean) = TextView(this).apply {
        text = value
        textSize = size
        setTextColor(color)
        if (bold) typeface = Typeface.DEFAULT_BOLD
        setPadding(0, dp(10), 0, dp(6))
    }

    private fun field(hintValue: String) = EditText(this).apply {
        hint = hintValue
        textSize = 16f
        inputType = 8194
        singleLine = true
        setPadding(dp(12), dp(10), dp(12), dp(10))
    }

    private fun number(field: EditText): Double = field.text.toString().trim().replace(',', '.').toDoubleOrNull() ?: 0.0
    private fun params() = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)
    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
